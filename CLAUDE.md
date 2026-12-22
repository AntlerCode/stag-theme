# Stag theme

Stag is a VS Code color theme by Tibo, published under his brand **AntlerCode**. The feeling is
walking through a forested mountain range: calm and earthy like Gruvbox (which Tibo loves because
it doesn't overload his ADHD brain), but with brackets that pop so he can see at a glance where a
bracket opens and closes. An icon library may follow later, in its own repo (not this one). Goal: publish on the VS Code Marketplace
(publisher id `antlercode`) and Open VSX.

## Hard rules

- **Tibo's own four palette colors are never adjusted.** Not lighter, not darker, not "slightly
  tweaked". Use the exact hex. Transparency on top of copper for selections is OK.
- **Copper is the main UI accent.** Anything active, focused or "you are here" in the VS Code UI is
  copper. Copper is NOT used for syntax.
- **Shadow and bone are only for backgrounds** (dark and light variant). Inactive activity bar
  icons were bone once, but that was too busy; they are now grey `#9A9C98`, and bone on hover.
- **UI only: show "on/active" by coloring the icon itself, not with a box.** A toggled or active
  icon in VS Code's own UI turns copper with no border and no background (e.g. search's Match Case
  / Whole Word / Regex: `inputOption.activeForeground` copper, `activeBorder`/`activeBackground`
  transparent; activity bar: `modernActivityBarItem.activeForeground` copper). Where VS Code only
  offers a background key (e.g. `actionBar.toggledBackground`), keep it, or the state disappears.
  Does not apply to syntax or editor highlighting.
- **Blue is Tibo's least favorite color.** Only use it on things that show up the least.
- **Only one green in the syntax** (green). Two greens next to each other was rejected.
- **Neighbouring tokens must never share close shades** (e.g. `sharp: true` with lilac + blue-purple
  was rejected). Always check what sits next to what.
- **Follow Gruvbox's mapping 1:1** unless a choice below says otherwise. Gruvbox (jdinhlife VS Code
  theme, Dark Soft) is the reference for "which token gets which role".
- Keywords are deliberately quiet (ember blends into the background) so the bright colors carry the
  meaning.

## Palette

Colors have plain names (orange, purple, teal...). Until 2026-12-15 the syntax colors had nature names;
in older commits: larch gold = gold, alpine lake = teal, thistle = purple, cloudberry = orange,
deep pine = green, sandstone = sand, gentian = blue, mountain mist = dark grey, trail stone = grey,
fog = light grey.

### Tibo's palette (locked)
- Stag shadow `#1A1A1B`: dark background
- Ember `#9E3A3E`: keywords (`import`, `export`, `const`, `let`, `function`, `interface`, `type`,
  `return`, `if`, `=>`, `new`, Go `package`/`import`/`struct`)
- Aged copper `#B87333`: UI accent, selection (`#B8733359`), other occurrences (`#B8733326`), cursor,
  matching bracket box, current line number, active tab line, active activity bar icon, buttons,
  badges, links, focus borders
- Bone `#FAF7F2`: light-variant background; activity bar icon on hover

### Syntax colors (chosen together, can be tuned)
- Gold `#F2B43C`: functions and methods, types/interfaces/classes, JSX & HTML attributes
  (`className=`, `key=`), CSS class and ID selectors, CSS functions (`calc`, `rotate`)
- Teal `#6FC3C7`: variables and parameters
- Purple `#C9A0DC`: props, object keys, property access, CSS property names
- Orange `#FFA24A`: values: numbers, `true`/`false`/`null`, constants, CSS units (`rem`, `%`, `px`)
- Green `#4A9E5C`: JSX/HTML tags and components, CSS pseudo-classes/elements (`:hover`, `::before`)
- Sand `#D9BE8E`: strings
- Blue `#7F9CF5`: rare things only: regex, escapes like `\n`, `this`, CSS element selectors (`body`)
- Dark grey `#7D8A8C`: comments (italic)
- Grey `#9A9C98`: punctuation and operators
- Light grey `#D0D3CF`: default UI text / unscoped text (not used for code identifiers)

### Brackets, Stag Dark (main theme, palette colors, by nesting level 1-6)
Three colors, repeated from level 4 like VS Code's own themes: purple `#C9A0DC`, green `#4A9E5C`,
orange `#FFA24A`, then purple, green, orange again. The order changed on 2026-12-16 (was orange,
purple, green): an orange level-1 bracket blended into gold function names (`log(`), and a purple
level-2 bracket into purple keys (`stats: {`). Purple first fixes both; B (purple, orange, green) and
C (green, orange, purple) were rejected because orange at level 2 sits next to orange numbers. Unexpected bracket: ember `#9E3A3E`. Tibo adores
these three; don't add a fourth. Tried and rejected for levels 4-6: blue (gentian) at level 5, teal
at level 5 (too much teal in the theme already, and variables stay teal).

### Brackets, Stag Dark High Vis Brackets (variant; never call it "neon" in anything user-facing)
The same three colors in the same order, pushed as vivid as a screen allows: purple `#E066FF`,
green `#00FF6A`, orange `#FF8A00`, repeated from level 4. Unexpected bracket `#FF3B3B`. Bracket pair
guides use the same colors. Meant to pop "like there is no tomorrow": don't tone it down. Until
2026-12-15 it used different hues (magenta, lime, cyan, electric blue).

### Stag Light (generated, WCAG AA)
Every text color is at least 4.5:1 on bone, measured on the line highlight `#F6F3ED`; icons, cursor
and borders at least 3:1. Syntax: gold `#7F6D00` (olive), orange `#BA4C00` (burnt), sand `#7F6A52`
(taupe), teal `#1C797D`, purple `#865F97`, green `#267D3D`, blue `#5069BE`, punctuation `#6E6E6B`,
comments `#5A7180`, ember unchanged. Gold, orange and sand were moved apart by hue because at this
darkness they all turn the same brown. Copper (3.5:1 on bone) stays for non-text (cursor, tab line,
focus, active icons, badges); where Stag Dark uses copper as text, Stag Light uses shadow.
High Vis Light brackets: purple `#7D00B3`, green `#005B05`, orange `#873300` (7.5:1, Tibo picked the
heaviest option), unexpected ember. On a light background bright means faint, so "high vis" there
means darker and saturated, not brighter.
All values live in `scripts/build-variants.ts`. Stag Dark is NOT WCAG AA: ember keywords are 2.6:1 on
shadow, by design (quiet keywords) and ember is locked.

### Terminal (ANSI)
Most-used colors go amber > green > blue > purple: cyan (fish arguments/flags) is gold, green is
green, blue is blue (bright blue: teal), magenta is purple. Status colors (red/yellow) are outside
that order. npm audit severities are bold, and VS Code draws bold in bright colors, so they show
as bright yellow / bright red / bright magenta. Those are set to a progression: moderate gold
`#F2B43C`, high orange `#FFA24A`, critical ember `#9E3A3E`. Command names (`pnpm`, `bun`) should be red; that is a fish setting
(`fish_color_command`), not something the theme controls.
Shell languages in the editor (bash/sh/zsh, later PowerShell) match the fish theme, because it's
what you type in a terminal: commands ember (built-ins and your own functions too), arguments and
flags gold (plain numbers as arguments too), quotes sand, every variable teal, `|` `||` `&&` grey.

### Same role, same color, in every language (checked 2026-12-20)
- Built-in types are gold like other types (`int`, `u32`, `usize`, `[string]`), except C#, where the
  C# extension calls them keywords, so they stay ember.
- `this`/`self`/`super` are blue everywhere. Keys are purple everywhere (YAML, TOML, SCSS maps, GraphQL
  fields), except JSON: Tibo picked ember keys (quotes included), gold `true`/`false`/`null`, orange
  numbers, sand strings (2026-12-20, option B of five), so JSON uses the main palette. Copper keys
  were offered and not picked (copper stays UI only). HTML/XML/Vue/Svelte tags are green.
- Untagged text: where a grammar leaves variables untagged, Stag colors untagged text teal (C, C++,
  Dart, Java, Kotlin, Python, R, Ruby, Scala, SQL, Swift); where it leaves punctuation untagged, grey
  (Lua, Zig); Rust leaves field access untagged, so purple. Never light grey for code.
- A sigil or prefix belongs to its token: `$` of variables, `@` of decorators and annotations, `:` of
  atoms and symbols, `0x`/`n`/`j` of numbers, `f`/`r`/`b`/`s` of strings, the `&`/`;` of `&amp;`.
- Dockerfile and Makefile recipes follow the fish style too: instructions ember, arguments gold.

### Derived UI greys
`#242426`, `#2F2F32`, `#3B3B3F`, `#4D4D52` (from shadow, for panels, borders, inactive UI).
Light variants: `#F0ECE4`, `#E6E1D8`, `#D9D3C8`, `#C7C0B3` (from bone), used only for backgrounds.

## Rejected (don't suggest again)
Light versions of the terminal, fish and Starship files (dark only, for good). Bone as text color in code (popped too much; the Starship prompt is the exception), birch `#C9C2B6` and light grey as identifier colors ("code, not an
essay"), pink `#E8A3B5` for variables (looked like a "brothel theme" with teal + purple),
light green `#9DBF6A` as a second green, granite and bilberry in their old roles, heather, rowanberry
next to alpenglow, white brackets, lavender brackets that fade, mint brackets next to greens.

## Backlog
All open work lives in `BACKLOG.md` (imported below). When something is finished, tick it and move
it to its Done section with the date; add new items there, never back into this file.

@BACKLOG.md

## Files
- `themes/stag-dark.json`: the main theme ("Stag Dark"), self-contained. Edit this directly.
- `themes/stag-dark-high-vis-brackets.json`, `themes/stag-light.json`,
  `themes/stag-light-high-vis-brackets.json`: GENERATED, never edit them by hand.
  `scripts/build-variants.ts` builds them from `stag-dark.json`: High Vis swaps the name and the bracket
  colors (the high-vis values live in that script); Light swaps the name, `"type"`, every
  background key whose color is shadow or a derived grey, and the UI text greys (keys named
  `...foreground` in `colors` only, mirrored to the same contrast on bone). Syntax colors are swapped
  everywhere for darker AA versions. The light values live in that script.
  Run `bun run build` after changing `stag-dark.json`; packaging also runs it automatically
  (`vscode:prepublish`).
  - `colors`: VS Code UI.
  - `tokenColors`: TextMate rules. Stag's own rules are named `"Stag: ..."`; later/more specific
    rules win.
  - `semanticTokenColors`: TypeScript semantic colors (`function`, `parameter`, `property`,
    `variable`, `component`...). These win over `tokenColors` in TS/TSX.
- `extras/`: Stag Dark for terminals (Ghostty, Kitty, Alacritty, WezTerm, Windows Terminal, Ptyxis,
  GNOME Terminal (a script that writes a dconf profile with a fixed id), iTerm2), a fish theme (commands ember, arguments gold, quotes sand, variables teal, unknown
  command `#FF3B3B`), a Starship prompt and the iTerm2-Color-Schemes YAML, GENERATED by `scripts/build-extras.ts` from `stag-dark.json` (part of `bun run build`);
  `extras/README.md` (hand-written) is the install guide. Terminal colors are exactly VS Code's
  `terminal.*` colors; the selection is the copper selection blended solid onto shadow. The Starship
  prompt's layout is hand-written in `scripts/starship/stag-dark.toml` (from Starship's Gruvbox
  Rainbow preset); the build only fills in its palette (a background and text slot per segment).
  Segments, Tibo's palette first: you ember, folder copper, git green, language sand, docker and
  clock dark greys. Shadow text on bright segments, bone text on ember and the greys (Tibo's choice:
  the prompt is the one place bone is a text color; no faded grey text). No blue or teal. Terminals,
  fish, Starship: dark only, on purpose (Tibo won't support light terminal versions). Neovim (`stag.nvim`): all four versions.
- `extras/nvim/`: the Neovim colorscheme, published as `AntlerCode/stag.nvim`, GENERATED by
  `scripts/build-nvim.ts` from all four theme JSONs. Hand-written Lua is in `scripts/nvim/`
  (`lua/stag/init.lua` loader, `lua/stag/groups.lua` highlight groups, lualine theme, README);
  the build adds `lua/stag/palettes.lua` and `colors/stag*.lua`. Shared color tables (dark roles,
  light swaps) are in `scripts/palette.ts`, used by both builds.
  To update stag.nvim after `bun run build`: copy `extras/nvim/` over a clone of
  `AntlerCode/stag.nvim` (keep its `.git`), commit and push. No release or tag needed.
- `extras/jetbrains/`: the JetBrains theme plugin (IntelliJ IDEA, GoLand, WebStorm...), all four
  versions, GENERATED by `scripts/build-jetbrains.ts` from the four theme JSONs (part of
  `bun run build`). `src/` holds `META-INF/plugin.xml` (plugin id `dev.antlercode.stag`, version from
  `package.json`) and per version a UI theme (`themes/<id>.theme.json`) plus an editor color scheme
  (`themes/<id>.xml`); colors are read by VS Code key, transparency blended solid onto the
  background. The installable plugin is `extras/jetbrains/build/stag-theme-jetbrains-<version>.jar`
  (not committed; the release workflow attaches it to the GitHub release and uploads it to the
  JetBrains Marketplace with the `JETBRAINS_MARKETPLACE_TOKEN` secret), plus
  `stag-theme-jetbrains.jar` without the version, which IntelliJ IDEA and WebStorm (Flatpak) on this
  laptop link to from their plugins folder: run `bun run build`, restart the IDE. The plugin icon
  is `scripts/jetbrains/pluginIcon.svg` (the logo). Key names are per language and differ in
  spelling (`JSON.PROPERTY_KEY`, `GO_PACKAGE`, `PY.SELF_PARAMETER`); a wrong name is silently
  ignored, and IntelliJ's own Darcula add-ons override some general keys, so every key they set is
  set explicitly. JetBrains has no built-in bracket colors: the scheme sets the Rainbow Brackets
  plugin's keys (`ROUND_BRACKETS_RAINBOW_COLOR0`... outermost first, purple, green, orange).
- `package.json`: extension manifest (`publisher: antlercode`, current version in there). Its
  `configurationDefaults` turns on `editor.guides.bracketPairs: "active"` for anyone with Stag installed.
- `scripts/`: build helpers, excluded from the package via `.vscodeignore`.
- `.vscode/launch.json`: press F5 to open a test window with the theme; saving the JSON updates it live.
- `LICENSE-gruvbox-generator`: MIT license of the Gruvbox generator the first version was built with.
  Keep it and credit Gruvbox in the README.

The JSON was originally generated by swapping every Gruvbox Dark Soft color for its Stag counterpart
(red→ember, orange→ember, yellow→gold, aqua→gold, green→sand, blue→teal, purple→orange,
grey→dark grey) and then applying the Stag choices above. From now on, edit the JSON directly.

## Workflow
- Find a token's scope: in the F5 window run "Developer: Inspect Editor Tokens and Scopes".
- Package: `bunx @vscode/vsce package --allow-missing-repository --skip-license` (bump `version` first).
- Install locally so the normal VS Code window uses it: `code --install-extension <file>.vsix --force`,
  then "Developer: Reload Window". The F5 window uses the files directly; the normal window only
  changes after a package + install.
- Publish (VS Code Marketplace + Open VSX + GitHub release): bump `version` and add a CHANGELOG entry,
  commit, merge to `main`, then push a tag: `git tag v0.1.1 && git push origin v0.1.1`.
  `.github/workflows/release.yml` checks the tag matches `package.json`, packages once and publishes:
  Marketplace via trusted publishing (`vsce publish --oidc`, workflow registered on the `antlercode`
  publisher), Open VSX via the `OVSX_PAT` repo secret, the JetBrains Marketplace via the
  `JETBRAINS_MARKETPLACE_TOKEN` secret, and attaches the `.vsix` and the `.jar` to a GitHub release.
  The Marketplace refuses an existing version number, so even a README-only change needs a bump.
  `extras/` is loaded from GitHub, so terminal/fish fixes only need a push to `main`, no release.
- Pushing from this laptop: plain `git push` has no login; use
  `git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push ...` (gh is logged in).

## Working with Tibo
- He's a self-taught TypeScript/React developer (Go + Gin at work), on Fedora at home, WSL at work.
  Uses bun, Biome, Tailwind.
- Show changes as real code previews using the theme, ideally one block that uses every color.
- When offering choices, show full side-by-side versions (3 or 5) with only the undecided colors
  changing.
- Explain with an example for every point, shown next to its worse/better version. Plain prose, no tables.
- For small tweaks, give him the exact JSON keys and values to edit himself rather than rebuilding
  the whole theme.
