# Stag backlog

The single list of everything still to do. Tick a box when it's done, and move finished items to
**Done** with the date so there's a record. New ideas go under the section that fits.

## Next up
- [ ] Look through every snippet in the dev window (reload it first). On 2026-12-20 all languages
      were fixed with the grammar tester (VS Code's own grammars, or the usual extension's for
      GraphQL, Elixir, Kotlin, Scala, Svelte, Vue, Zig, TOML); only C, C++ and bash were also
      checked on screen.
- [ ] Retake the README bracket screenshots (`images/brackets-stag-dark.png` and the High Vis one):
      they still show the old order (orange, purple, green).
- [ ] Once Ghostty and WezTerm ship a release with the new iTerm2-Color-Schemes, add "or pick Stag
      Dark from the built-in list" for both to `extras/README.md`.

## Road to 1.0.0
Once everything here is done, release 1.0.0.
- [ ] Check the main languages by hand in Stag Dark, the same way TS/TSX, Go and CSS were checked
      (every token next to its neighbours, Gruvbox's mapping as reference). Snippets are in
      `~/projects/stag-snippets/` (outside this repo), one folder per language. Legacy languages
      (Perl, VB, COBOL, Fortran, Objective-C) are skipped on purpose.
  - Web:
    - [x] TypeScript
    - [x] TSX (React)
    - [x] JavaScript
    - [x] HTML
    - [x] CSS
    - [x] SCSS
    - [x] Vue
    - [x] Svelte
    - [x] JSON
    - [x] GraphQL
    - [x] Markdown
  - Backend and apps:
    - [x] Go
    - [x] Rust
    - [x] Java
    - [x] Kotlin
    - [x] C#
    - [x] Python
    - [x] PHP
    - [x] Ruby
    - [x] Scala
    - [x] Elixir
    - [x] Dart (Flutter)
    - [x] Swift
  - Systems:
    - [x] C (2026-12-16: untagged names teal, `#define` bodies teal, built-in types gold, `#include`/`#define`/`sizeof` ember)
    - [x] C++ (2026-12-20: `uint8_t`/`size_t` and concepts gold like `int`, `*` and `&` always grey,
          `static_cast`/`new`/`delete`/`typeid` ember)
    - [x] Zig
  - Data and scripting:
    - [x] SQL
    - [x] R
    - [x] Lua
    - [x] bash (2026-12-16: matches the fish theme: commands ember, arguments and flags gold, quotes sand,
          every variable teal incl. `$@`; `case` labels sand; `||` `-z` `-f` grey)
    - [x] PowerShell
  - Config and build:
    - [x] YAML
    - [x] TOML
    - [x] XML
    - [x] Dockerfile
    - [x] Makefile
- [ ] JetBrains IDEs (GoLand, WebStorm, IntelliJ...): Stag as a JetBrains theme plugin.

## Backlog
- [ ] Inactive bracket pair guide colors (`editorBracketPairGuide.background1-6`), only needed if
      the guide default ever changes from `"active"` to `true`.
- [ ] `useState<Tine[]>` is all gold (function and type share gold). Accepted for now.
- [ ] C/C++: the return type sits right before the function name, so `int main(` and `tine_t *tine_new(`
      are gold next to gold (types and functions share gold). Accepted for now, same as `useState<Tine[]>`.
- [ ] Go fields are purple where declared but teal in `t.Label` (grammar limit). Accepted for now.

## Later
- [ ] From 2027-06-14 (extension 6 months on the Marketplace): apply for the verified publisher badge
      with `antlercode.dev` (registered 2026-06-29, so old enough from 2026-12-29). Marketplace manage
      page → publisher → Details → Verified domain → Save → Verify, add the TXT record to DNS, review
      takes up to 5 business days. Changing the publisher display name later removes the badge.
- [ ] Before that: make `https://antlercode.dev` answer 200 itself. It now redirects (308) to `www.`,
      and Microsoft requires a 200 from the domain (subdomains like www don't count).
- [x] Open VSX namespace claim: https://github.com/EclipseFdn/open-vsx.org/issues/17329 (wait for approval).

## Not possible in a theme (for reference)
- Copper fill on the title bar layout toggles (side bar / panel): VS Code shows their state by icon
  shape only, in the title bar text color.
- Next.js startup banner color: Next.js prints it in a fixed RGB purple.
- Red command names (`pnpm`, `bun`) in the terminal: that's fish's `fish_color_command`.
- Bash `case` labels: the `)` after `1)`, `start|stop)` or `*)` shows as an unexpected bracket
  (ember). VS Code's bracket matcher doesn't know `case` syntax; the theme can't change that.
- C grammar: enum values (`SPRING`), struct field declarations and the name in `struct tine` have no
  tag, so they fall back to teal (Microsoft's C/C++ extension colors enum values orange through
  semantic highlighting).
- C++ grammar: names it can't place fall back to teal: the name in `concept Labeled =`, `std::nullopt`,
  `std::endl`, and sometimes a type (`vector`, `T` in `const std::vector<T>& items`), gold elsewhere.
  Microsoft's C/C++ extension fixes these through semantic highlighting.
- Untagged names: Dart, Java, Kotlin, Python, R, Ruby, Scala, SQL and Swift grammars leave
  variables (and sometimes types or calls) untagged; Stag colors untagged text in those languages
  teal. Side effect: some commas and colons are teal in Kotlin (fwcd grammar), Scala and SQL. The
  language extensions (Pylance, Dart, rust-analyzer, Java...) fix this with semantic highlighting.
- C#: `int`/`string` stay ember (keywords), because the C# extension calls them keywords; LINQ
  `select` and `Season.Spring` in a switch arm show gold.
- Rust: struct field declarations (`id: u32`) are teal, field access (`self.tines`) purple.
- Python: attributes (`self.name`) stay teal without Pylance.
- PowerShell: the `-` of a flag shares the tag of `=` (grey); `$this` can't be told apart from `$_` (teal).
- Elixir: keys (`name:`) and atoms (`:ok`) share one tag, both orange.
- SCSS: a property inside a one-line nested block can read as a tag (`content` blue).
- Swift: argument labels at the call site (`Stag(name:)`) are gold.
- Bash grammar mistakes: math in `$(( a * 2 + 1 ))` is read as a command (`*` blue, numbers gold);
  an unquoted regex after `=~` has no scope (light grey); `${var//foo/bar}` tags `foo`/`bar` as
  variables (teal).

## Done
- [x] 2026-12-20: JSON uses the main palette: keys ember (quotes too), `true`/`false`/`null` gold,
      numbers orange, strings sand. Picked B from five side-by-side options (copper keys rejected).
- [x] 2026-12-16: Bracket order is now purple, green, orange in every version (was orange, purple,
      green): orange next to gold function names and purple next to purple keys blended. Chosen
      from four side-by-side options (A).
- [x] 2026-12-16: GNOME Terminal: `extras/gnome-terminal/stag-dark.sh` (generated) adds or updates a
      "Stag Dark" dconf profile. Tested on a throwaway dconf (fresh, run twice, existing profiles),
      then installed from GitHub on Tibo's laptop and approved in GNOME Terminal.
- [x] 2026-12-16: Install guides sweep: every terminal in `extras/README.md` has a download command
      (all URLs checked, tested in fish), Windows Terminal copies via PowerShell; Neovim guides (README
      and stag.nvim) show the built-in `vim.pack` first (tested in a clean Neovim 0.13), then lazy.nvim.
- [x] 2026-12-16: String quote marks are sand like the string they wrap (`"Stag: string quotes match
      the string"`, after the punctuation rule). JSON key quotes and `${` `}` stay grey.
- [x] 2026-12-16: Stag Dark claimed on terminalthemes.com (Tibo), after the iTerm2-Color-Schemes pull
      request was merged.
- [x] 2026-12-16: Starship prompt recolored with Tibo's palette first: ember, copper, green, sand,
      then dark greys; bone text instead of faded grey (rainbow with gold/teal looked ugly).
- [x] 2026-12-15: Starship prompt `extras/starship/stag-dark.toml` (Gruvbox Rainbow layout in Stag
      colors), generated by `scripts/build-extras.ts`. One-command downloads for it and the fish theme
      in `extras/README.md`.
- [x] 2026-12-15: Neovim: `AntlerCode/stag.nvim` published (all four versions, generated into
      `extras/nvim/` by `scripts/build-nvim.ts`), tested in Neovim 0.13, linked from the README.
- [x] 2026-12-15: Published on the VS Code Marketplace (publisher `antlercode`); releases now go out
      through `.github/workflows/release.yml` on version tags (0.1.1 was the first).
- [x] 2026-12-15: fish theme `extras/fish/stag-dark.theme` (commands ember, arguments gold, quotes sand,
      variables teal, unknown commands `#FF3B3B`).
- [x] 2026-12-15: Stag Dark for terminals in `extras/` (Ghostty, Kitty, Alacritty, WezTerm, Windows
      Terminal, Ptyxis, iTerm2), generated by `scripts/build-extras.ts`.
- [x] 2026-12-15: Published 0.1.0 on Open VSX (namespace `antlercode`): https://open-vsx.org/extension/antlercode/stag-theme
- [x] 2026-12-15: README describes the light versions (no light screenshots, on purpose).
- [x] 2026-12-15: High Vis Light brackets: orange `#873300`, purple `#7D00B3`, green `#005B05` (7.5:1).
- [x] 2026-12-15: Stag Light and Stag Light High Vis Brackets are WCAG AA (contrast audit: every text
      color at least 4.5:1, every icon/border at least 3:1).
- [x] 2026-12-15: Light variants, step 1: Stag Light and Stag Light High Vis Brackets exist, generated from
      Stag Dark with bone backgrounds and darker UI text (`scripts/build-variants.ts`, was
      `build-high-vis.ts`).
- [x] 2026-12-15: README screenshots (TSX in both themes). Screenshots stay out of the `.vsix`; the
      Marketplace loads them from GitHub, so the repo must be public and pushed before publishing.
- [x] 2026-12-15: Brackets in both themes are orange, purple, green, repeated from level 4 (blue and then
      teal at level 5 were rejected). High Vis uses the same three at full brightness instead of
      magenta / lime / cyan / electric blue.
- [x] 2026-12-15: Palette colors renamed to plain names (orange, purple, teal...).
- [x] 2026-12-15: Go and CSS checked. Plain words in CSS values (`opacity` in `transition`) and the `#` of hex
      colors are now orange. Go field access (`t.Label`) stays teal: the Go grammar doesn't tag
      it as a property, so a theme can't fix it.
- [x] 2026-12-14: No theme called "Stag Theme" found on the Marketplace or Open VSX.
- [x] 2026-12-14: `repository` field, README text and changelog.
- [x] 2026-12-14: `LICENSE` (MIT, copyright AntlerCode).
- [x] 2026-12-14: JSON text values are sand. Markdown titles by level: ember, ember, gold,
      sand, green, orange (no blue, it was too bold). Inline code is sand.
- [x] 2026-12-14: Explorer git colors: renamed files are grey, so only conflicts are purple. New and
      staged new files both stay green (the `U` / `A` letter tells them apart).
- [x] 2026-12-14: Change marks (line numbers and scrollbar): added green, edited teal, deleted ember.
      Purple for edited was tried and rejected: it felt like a warning.
- [x] 2026-12-14: Gruvbox leftovers (yellow, red, greys, link color, blues) are on the palette. Search
      matches are copper.
- [x] 2026-12-14: Main theme's bracket colors reviewed and approved.
- [x] 2026-12-14: Extension icon (`images/stag-theme-logo.png`), set in `package.json`.
- [x] 2026-12-09: Activity bar: copper selected icon, grey others, bone on hover, no backgrounds.
- [x] 2026-12-09: Toggles (Match Case etc.) show "on" as a copper icon, no box.
- [x] 2026-12-09: Stag Dark High Vis Brackets variant, generated by `scripts/build-high-vis.ts`.
- [x] 2026-12-09: Bracket pair guide on by default (`"active"`).
- [x] 2026-12-09: Diff view in low-opacity green / ember.
- [x] 2026-12-09: Terminal color order and npm audit severity progression.
