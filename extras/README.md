# Stag Dark for your terminal

The same colors as the terminal inside VS Code with Stag Dark, for the terminal you use outside it.
Each section below has a command that downloads the file to the right place; paste it into your
terminal (it works in fish, bash and zsh). Or download the file from this folder yourself.

These files are generated from `themes/stag-dark.json`. If you want to change a color, change it
there and run `bun run build`.

## Ghostty

1. Download it into `~/.config/ghostty/themes/`:
   ```sh
   mkdir -p ~/.config/ghostty/themes; curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/ghostty/stag-dark -o ~/.config/ghostty/themes/stag-dark
   ```
2. Add `theme = stag-dark` to `~/.config/ghostty/config`.

## Kitty

1. Download it into `~/.config/kitty/themes/`:
   ```sh
   mkdir -p ~/.config/kitty/themes; curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/kitty/stag-dark.conf -o ~/.config/kitty/themes/stag-dark.conf
   ```
2. Run `kitten themes --reload-in=all stag-dark`, or add `include themes/stag-dark.conf` to
   `~/.config/kitty/kitty.conf`.

## Alacritty

1. Download it into `~/.config/alacritty/themes/`:
   ```sh
   mkdir -p ~/.config/alacritty/themes; curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/alacritty/stag-dark.toml -o ~/.config/alacritty/themes/stag-dark.toml
   ```
2. Add this to `~/.config/alacritty/alacritty.toml`:
   ```toml
   [general]
   import = ["~/.config/alacritty/themes/stag-dark.toml"]
   ```

## WezTerm

1. Download it into `~/.config/wezterm/colors/`:
   ```sh
   mkdir -p ~/.config/wezterm/colors; curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/wezterm/stag-dark.toml -o ~/.config/wezterm/colors/stag-dark.toml
   ```
2. Add `config.color_scheme = "Stag Dark"` to your `wezterm.lua`.

## Windows Terminal

1. Copy the scheme to your clipboard by running this in PowerShell:
   ```powershell
   (Invoke-WebRequest https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/windows-terminal/stag-dark.json -UseBasicParsing).Content | Set-Clipboard
   ```
2. In Windows Terminal, press `Ctrl+,`, click **Open JSON file** (bottom left) and paste it into
   the `"schemes": [ ... ]` list. If there's already a scheme in the list, put a comma between them.
3. Under **Profiles → Defaults → Appearance**, pick **Stag Dark** as the color scheme.

This also covers WSL: its shells run inside Windows Terminal.

## Ptyxis (Fedora's terminal)

1. Download and import it:
   ```sh
   curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/ptyxis/stag-dark.palette -o /tmp/stag-dark.palette; ptyxis --import-palette /tmp/stag-dark.palette
   ```
2. Open **Preferences → Profiles → your profile** and pick **Stag Dark** as the palette (click
   **Show All Palettes** if it isn't listed).

## GNOME Terminal

GNOME Terminal keeps its colors in profiles instead of theme files, so this is a small script that
adds a **Stag Dark** profile (running it again updates that profile; your other profiles stay).

1. Download and run it:
   ```sh
   curl -fsSL https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/gnome-terminal/stag-dark.sh -o /tmp/stag-dark.sh; sh /tmp/stag-dark.sh
   ```
2. Open **Preferences**, click **Stag Dark** under **Profiles**, then the arrow next to it and
   **Set as Default**. New windows use Stag Dark from then on.

## iTerm2 (macOS)

1. Download and import it (or double-click `iterm2/Stag Dark.itermcolors`):
   ```sh
   curl -fsSL "https://raw.githubusercontent.com/AntlerCode/stag-theme/main/extras/iterm2/Stag%20Dark.itermcolors" -o "/tmp/Stag Dark.itermcolors"; open "/tmp/Stag Dark.itermcolors"
   ```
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
