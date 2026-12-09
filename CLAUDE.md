# Stag theme

Stag is a VS Code color theme by Tibo, published under his brand **AntlerCode**. The feeling is
walking through a forested mountain range: calm and earthy like Gruvbox (which Tibo loves because
it doesn't overload his ADHD brain), but with brackets that pop so he can see at a glance where a
bracket opens and closes. An icon library may follow later. Goal: publish on the VS Code Marketplace
(publisher id `antlercode`) and Open VSX.

## Hard rules

- **Tibo's own four palette colors are never adjusted.** Not lighter, not darker, not "slightly
  tweaked". Use the exact hex. Transparency on top of copper for selections is OK.
- **Copper is the main UI accent.** Anything active, focused or "you are here" in the VS Code UI is
  copper. Copper is NOT used for syntax.
- **Shadow and bone are only for backgrounds** (dark and light variant). Inactive activity bar
  icons were bone once, but that was too busy; they are now trail stone `#9A9C98`, and bone on hover.
- **UI only: show "on/active" by coloring the icon itself, not with a box.** A toggled or active
  icon in VS Code's own UI turns copper with no border and no background (e.g. search's Match Case
  / Whole Word / Regex: `inputOption.activeForeground` copper, `activeBorder`/`activeBackground`
  transparent; activity bar: `modernActivityBarItem.activeForeground` copper). Where VS Code only
  offers a background key (e.g. `actionBar.toggledBackground`), keep it, or the state disappears.
  Does not apply to syntax or editor highlighting.
- **Blue is Tibo's least favorite color.** Only use it on things that show up the least.
- **Only one green in the syntax** (deep pine). Two greens next to each other was rejected.
- **Neighbouring tokens must never share close shades** (e.g. `sharp: true` with lilac + blue-purple
  was rejected). Always check what sits next to what.
- **Follow Gruvbox's mapping 1:1** unless a choice below says otherwise. Gruvbox (jdinhlife VS Code
  theme, Dark Soft) is the reference for "which token gets which role".
- Keywords are deliberately quiet (ember blends into the background) so the bright colors carry the
  meaning.

## Palette

### Tibo's palette (locked)
- Stag shadow `#1A1A1B`: dark background
- Ember `#9E3A3E`: keywords (`import`, `export`, `const`, `let`, `function`, `interface`, `type`,
  `return`, `if`, `=>`, `new`, Go `package`/`import`/`struct`)
- Aged copper `#B87333`: UI accent, selection (`#B8733359`), other occurrences (`#B8733326`), cursor,
  matching bracket box, current line number, active tab line, active activity bar icon, buttons,
  badges, links, focus borders
- Bone `#FAF7F2`: light-variant background; activity bar icon on hover

### Syntax colors (chosen together, can be tuned)
- Larch gold `#F2B43C`: functions and methods, types/interfaces/classes, JSX & HTML attributes
  (`className=`, `key=`), CSS class and ID selectors, CSS functions (`calc`, `rotate`)
- Alpine lake `#6FC3C7`: variables and parameters
- Thistle `#C9A0DC`: props, object keys, property access, CSS property names
- Cloudberry `#FFA24A`: values: numbers, `true`/`false`/`null`, constants, CSS units (`rem`, `%`, `px`)
- Deep pine `#4A9E5C`: JSX/HTML tags and components, CSS pseudo-classes/elements (`:hover`, `::before`)
- Sandstone `#D9BE8E`: strings
- Gentian `#7F9CF5`: rare things only: regex, escapes like `\n`, `this`, CSS element selectors (`body`)
- Mountain mist `#7D8A8C`: comments (italic)
- Trail stone `#9A9C98`: punctuation and operators
- Fog `#D0D3CF`: default UI text / unscoped text (not used for code identifiers)

### Brackets, Stag Dark (main theme, palette colors, by nesting level 1-6)
Cloudberry `#FFA24A`, thistle `#C9A0DC`, deep pine `#4A9E5C`, cloudberry `#FFA24A`, gentian `#7F9CF5`
(rare, deep level), thistle `#C9A0DC`. Unexpected bracket: ember `#9E3A3E`.

### Brackets, Stag Dark High Vis Brackets (variant; never call it "neon" in anything user-facing)
`#FF3DCB` magenta, `#B8FF5C` lime, `#3EE8FF` cyan, `#FF3DCB` magenta, `#4D8DFF` electric blue
(rare, deep level), `#B8FF5C` lime. Unexpected bracket `#FF3B3B`. Bracket pair guides use the same
colors.

### Terminal (ANSI)
Most-used colors go amber > green > blue > thistle: cyan (fish arguments/flags) is larch gold, green is
pine, blue is gentian (bright blue: lake), magenta is thistle. Status colors (red/yellow) are outside
that order. npm audit severities are bold, and VS Code draws bold in bright colors, so they show
as bright yellow / bright red / bright magenta. Those are set to a progression: moderate larch gold
`#F2B43C`, high cloudberry `#FFA24A`, critical ember `#9E3A3E`. Command names (`pnpm`, `bun`) should be red; that is a fish setting
(`fish_color_command`), not something the theme controls.

### Derived UI greys
`#242426`, `#2F2F32`, `#3B3B3F`, `#4D4D52` (from shadow, for panels, borders, inactive UI).

## Rejected (don't suggest again)
Bone as text color (popped too much), birch `#C9C2B6` and fog as identifier colors ("code, not an
essay"), alpine rose `#E8A3B5` for variables (looked like a "brothel theme" with lake + thistle),
forest fern `#9DBF6A` as a second green, granite and bilberry in their old roles, heather, rowanberry
next to alpenglow, white brackets, lavender brackets that fade, mint brackets next to greens.

## Open items
- Main-theme bracket colors were picked by Claude, not yet reviewed by Tibo.
- Backlog: full review of the high-vis bracket colors. Cyan and electric blue sit close to the alpine
  lake parameters (e.g. `(tine)`, `{label}`); very little hue room is left.
- `useState<Tine[]>` is all gold (function + type share gold). Accepted for now.
- Remaining Gruvbox-blue UI bits (e.g. info backgrounds) may need copper or neutral.
- Later: light variants of both themes (Stag Light and its High Vis Brackets version, bone
  background). Copper on bone is ~3.3:1, so it needs care for text.
- Gruvbox leftovers not yet on the palette: `#C9922B` (warnings, modified files, terminal yellow),
  `#C94A4E` (errors, deleted files, terminal red), greys `#A3A6A2` `#B9BCB8` `#E4E6E2`, link `#D08A4A`.
- Check other languages (Go, CSS, JSON, Markdown); most testing so far was TS/TSX.
- Icon, license (likely MIT), README screenshots, `repository` field, check the name "Stag" is free.

## Files
- `themes/stag-dark.json`: the main theme ("Stag Dark"), self-contained. Edit this directly.
- `themes/stag-dark-high-vis-brackets.json`: "Stag Dark High Vis Brackets". GENERATED, never edit it
  by hand. `scripts/build-high-vis.ts` copies the main theme and swaps only the name and the bracket
  colors (the high-vis bracket values live in that script). Run `bun run build` after changing
  `stag-dark.json`; packaging also runs it automatically (`vscode:prepublish`).
  - `colors`: VS Code UI.
  - `tokenColors`: TextMate rules. Stag's own rules are named `"Stag: ..."`; later/more specific
    rules win.
  - `semanticTokenColors`: TypeScript semantic colors (`function`, `parameter`, `property`,
    `variable`, `component`...). These win over `tokenColors` in TS/TSX.
- `package.json`: extension manifest (`publisher: antlercode`, current version in there). Its
  `configurationDefaults` turns on `editor.guides.bracketPairs: "active"` for anyone with Stag installed.
- `scripts/`: build helpers, excluded from the package via `.vscodeignore`.
- `.vscode/launch.json`: press F5 to open a test window with the theme; saving the JSON updates it live.
- `LICENSE-gruvbox-generator`: MIT license of the Gruvbox generator the first version was built with.
  Keep it and credit Gruvbox in the README.

The JSON was originally generated by swapping every Gruvbox Dark Soft color for its Stag counterpart
(red→ember, orange→ember, yellow→gold, aqua→gold, green→sandstone, blue→lake, purple→cloudberry,
grey→mist) and then applying the Stag choices above. From now on, edit the JSON directly.

## Workflow
- Find a token's scope: in the F5 window run "Developer: Inspect Editor Tokens and Scopes".
- Package: `bunx @vscode/vsce package --allow-missing-repository --skip-license` (bump `version` first).
- Install locally so the normal VS Code window uses it: `code --install-extension <file>.vsix --force`,
  then "Developer: Reload Window". The F5 window uses the files directly; the normal window only
  changes after a package + install.
- Publish: create publisher on the Marketplace management page and upload the `.vsix` manually.
  Azure DevOps global PATs were retired Dec 1, 2026, so skip the PAT route; for automation use
  GitHub Actions Trusted Publishing (`vsce publish --oidc`).

## Working with Tibo
- He's a self-taught TypeScript/React developer (Go + Gin at work), on Fedora at home, WSL at work.
  Uses bun, Biome, Tailwind.
- Show changes as real code previews using the theme, ideally one block that uses every color.
- When offering choices, show full side-by-side versions (3 or 5) with only the undecided colors
  changing.
- Explain with an example for every point, shown next to its worse/better version. Plain prose, no tables.
- For small tweaks, give him the exact JSON keys and values to edit himself rather than rebuilding
  the whole theme.
