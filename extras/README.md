# Stag Dark for your terminal

The same colors as the terminal inside VS Code with Stag Dark, for the terminal you use outside it.
Download the file for your terminal from this folder, then follow its steps below.

These files are generated from `themes/stag-dark.json`. If you want to change a color, change it
there and run `bun run build`.

## Ghostty

1. Copy `ghostty/stag-dark` to `~/.config/ghostty/themes/stag-dark`.
2. Add `theme = stag-dark` to `~/.config/ghostty/config`.

## Kitty

1. Copy `kitty/stag-dark.conf` to `~/.config/kitty/themes/stag-dark.conf`.
2. Run `kitten themes --reload-in=all stag-dark`, or add `include themes/stag-dark.conf` to
   `~/.config/kitty/kitty.conf`.

## Alacritty

1. Copy `alacritty/stag-dark.toml` to `~/.config/alacritty/themes/stag-dark.toml`.
2. Add this to `~/.config/alacritty/alacritty.toml`:
   ```toml
   [general]
   import = ["~/.config/alacritty/themes/stag-dark.toml"]
   ```

## WezTerm

1. Copy `wezterm/stag-dark.toml` to `~/.config/wezterm/colors/stag-dark.toml`.
2. Add `config.color_scheme = "Stag Dark"` to your `wezterm.lua`.

## Windows Terminal

1. Open Windows Terminal, press `Ctrl+,` and click **Open JSON file** (bottom left).
2. Paste the contents of `windows-terminal/stag-dark.json` into the `"schemes": [ ... ]` list.
3. Under **Profiles → Defaults → Appearance**, pick **Stag Dark** as the color scheme.

This also covers WSL: its shells run inside Windows Terminal.

## Ptyxis (Fedora's terminal)

1. Run `ptyxis --import-palette stag-dark.palette` in the folder where you downloaded it.
2. Open **Preferences → Profiles → your profile** and pick **Stag Dark** as the palette (click
   **Show All Palettes** if it isn't listed).

## iTerm2 (macOS)

1. Double-click `iterm2/Stag Dark.itermcolors` to import it.
2. In **Settings → Profiles → Colors**, pick **Stag Dark** under **Color Presets**.

## fish shell

A terminal theme colors what programs print; this one colors what you type in fish, with the same
roles as in code: commands red, arguments gold, quoted text sand, variables teal, comments grey. A
command that doesn't exist turns bright red, so typos stand out. Needs fish 3.4 or newer.

1. Download it into `~/.config/fish/themes/` by pasting this into fish:
   ```fish
   mkdir -p ~/.config/fish/themes; curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/fish/stag-dark.theme -o ~/.config/fish/themes/stag-dark.theme
   ```
2. Try it with `fish_config theme choose stag-dark`. To keep it, run `fish_config theme save stag-dark`.
   Every open fish window switches right away.

## Starship prompt

A colored prompt for [Starship](https://starship.rs) (works in fish, bash, zsh and PowerShell),
made from the Gruvbox Rainbow preset in Stag colors: you in ember, the folder in copper, the git
branch in green, the language version in sand, the clock in dark grey. Needs a
[Nerd Font](https://www.nerdfonts.com) in your terminal for the arrows and icons.

On Linux, macOS and WSL, paste this into your terminal (fish, bash or zsh). It downloads the
prompt and keeps your current one as `~/.config/starship.toml.bak`:

```sh
mkdir -p ~/.config; cp -n ~/.config/starship.toml ~/.config/starship.toml.bak 2>/dev/null; curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/starship/stag-dark.toml -o ~/.config/starship.toml
```

Open a new prompt (or press Enter) to see it. To go back, rename `starship.toml.bak` to
`starship.toml`. On Windows outside WSL, save `starship/stag-dark.toml` as
`%USERPROFILE%\.config\starship.toml`.

## A note on what a terminal theme does

A terminal theme sets the terminal's background, text, cursor, selection and its 16 ANSI colors.
Programs then use those 16 colors, so `git status`, `ls` and your prompt all fit Stag. It doesn't
add syntax highlighting: `cat file.ts` stays plain. Highlighting in the terminal comes from the
program itself, like Neovim or `bat`.
