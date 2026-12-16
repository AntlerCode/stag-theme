// Builds the Stag Dark ports for other tools into extras/, from themes/stag-dark.json.
// The terminal colors are exactly the VS Code terminal's, so a terminal outside VS Code looks the same.
// Run with every build:  bun run build

import { darkGreys } from "./palette";

const theme = await Bun.file("themes/stag-dark.json").json();
const c: Record<string, string> = theme.colors;
const NAME = "Stag Dark";

const hex = (key: string) => {
	const v = c[key];
	if (!v || !/^#[0-9A-Fa-f]{6}$/.test(v)) throw new Error(`Expected a solid color for ${key}, got ${v}`);
	return v.toUpperCase();
};

// Terminals need a solid selection color: blend VS Code's translucent copper onto the background.
function blend(over: string, under: string) {
	const a = parseInt(over.slice(7, 9), 16) / 255;
	const ch = (i: number) =>
		Math.round(parseInt(over.slice(i, i + 2), 16) * a + parseInt(under.slice(i, i + 2), 16) * (1 - a));
	return `#${[1, 3, 5].map((i) => ch(i).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

const background = hex("terminal.background");
const t = {
	background,
	foreground: hex("terminal.foreground"),
	cursor: hex("editorCursor.foreground"),
	cursorText: background,
	selection: blend(c["editor.selectionBackground"], background),
	selectionText: hex("terminal.foreground"),
	// ANSI 0-15 in the usual order: black, red, green, yellow, blue, magenta, cyan, white, then bright.
	ansi: ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"].map((n) => hex(`terminal.ansi${n}`)),
	bright: ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"].map((n) =>
		hex(`terminal.ansiBright${n}`),
	),
};
const palette = [...t.ansi, ...t.bright];
const header = (comment: string) =>
	`${comment} ${NAME}, part of Stag Theme by AntlerCode (https://github.com/AntlerCode/stag-theme)\n${comment} Generated from themes/stag-dark.json, do not edit by hand.\n`;

const files: Record<string, string> = {};

files["ghostty/stag-dark"] = `${header("#")}
background = ${t.background}
foreground = ${t.foreground}
cursor-color = ${t.cursor}
cursor-text = ${t.cursorText}
selection-background = ${t.selection}
selection-foreground = ${t.selectionText}
${palette.map((p, i) => `palette = ${i}=${p}`).join("\n")}
`;

files["kitty/stag-dark.conf"] = `${header("#")}
background ${t.background}
foreground ${t.foreground}
cursor ${t.cursor}
cursor_text_color ${t.cursorText}
selection_background ${t.selection}
selection_foreground ${t.selectionText}
${palette.map((p, i) => `color${i} ${p}`).join("\n")}
`;

const tomlColors = (names: string[], colors: string[]) =>
	names.map((n, i) => `${n} = "${colors[i]}"`).join("\n");
const ansiNames = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];

files["alacritty/stag-dark.toml"] = `${header("#")}
[colors.primary]
background = "${t.background}"
foreground = "${t.foreground}"

[colors.cursor]
cursor = "${t.cursor}"
text = "${t.cursorText}"

[colors.selection]
background = "${t.selection}"
text = "${t.selectionText}"

[colors.normal]
${tomlColors(ansiNames, t.ansi)}

[colors.bright]
${tomlColors(ansiNames, t.bright)}
`;

files["wezterm/stag-dark.toml"] = `${header("#")}
[colors]
background = "${t.background}"
foreground = "${t.foreground}"
cursor_bg = "${t.cursor}"
cursor_border = "${t.cursor}"
cursor_fg = "${t.cursorText}"
selection_bg = "${t.selection}"
selection_fg = "${t.selectionText}"
ansi = [${t.ansi.map((x) => `"${x}"`).join(", ")}]
brights = [${t.bright.map((x) => `"${x}"`).join(", ")}]

[metadata]
name = "${NAME}"
author = "AntlerCode"
origin_url = "https://github.com/AntlerCode/stag-theme"
`;

const wtNames = ["black", "red", "green", "yellow", "blue", "purple", "cyan", "white"];
const wt: Record<string, string> = {
	name: NAME,
	background: t.background,
	foreground: t.foreground,
	cursorColor: t.cursor,
	selectionBackground: t.selection,
};
wtNames.forEach((n, i) => {
	wt[n] = t.ansi[i];
	wt[`bright${n[0].toUpperCase()}${n.slice(1)}`] = t.bright[i];
});
files["windows-terminal/stag-dark.json"] = `${JSON.stringify(wt, null, 2)}\n`;

// Ptyxis switches between [Light] and [Dark] with the system style; Stag Dark is used for both.
const ptyxisSection = (section: string) => `[${section}]
Background=${t.background}
Foreground=${t.foreground}
Cursor=${t.cursor}
${palette.map((p, i) => `Color${i}=${p}`).join("\n")}
`;
files["ptyxis/stag-dark.palette"] = `${header("#")}
[Palette]
Name=${NAME}

${ptyxisSection("Light")}
${ptyxisSection("Dark")}`;

// iTerm2 (.itermcolors), also the format for the iTerm2-Color-Schemes collection.
const plistColor = (key: string, color: string) => {
	const [r, g, b] = [1, 3, 5].map((i) => (parseInt(color.slice(i, i + 2), 16) / 255).toFixed(6));
	return `\t<key>${key}</key>
\t<dict>
\t\t<key>Alpha Component</key>
\t\t<real>1</real>
\t\t<key>Blue Component</key>
\t\t<real>${b}</real>
\t\t<key>Color Space</key>
\t\t<string>sRGB</string>
\t\t<key>Green Component</key>
\t\t<real>${g}</real>
\t\t<key>Red Component</key>
\t\t<real>${r}</real>
\t</dict>`;
};
const iterm: [string, string][] = [
	...palette.map((p, i) => [`Ansi ${i} Color`, p] as [string, string]),
	["Background Color", t.background],
	["Bold Color", t.foreground],
	["Cursor Color", t.cursor],
	["Cursor Text Color", t.cursorText],
	["Foreground Color", t.foreground],
	["Selected Text Color", t.selectionText],
	["Selection Color", t.selection],
];
files["iterm2/Stag Dark.itermcolors"] = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${iterm.map(([k, v]) => plistColor(k, v)).join("\n")}
</dict>
</plist>
`;

// Source format of the iTerm2-Color-Schemes collection (Gogh-based YAML), which generates Stag Dark
// for 30+ terminals and puts it in Ghostty's and WezTerm's built-in theme lists.
files["iterm2-color-schemes/Stag Dark.yml"] = `---
name: '${NAME}'
author: 'AntlerCode (https://github.com/AntlerCode/stag-theme)'
variant: 'dark'

${palette.map((p, i) => `color_${String(i + 1).padStart(2, "0")}: '${p}'`).join("\n")}

background: '${t.background}'
foreground: '${t.foreground}'
bold: '${t.foreground}'
cursor: '${t.cursor}'
cursor_text: '${t.cursorText}'
selection: '${t.selection}'
selection_text: '${t.selectionText}'
`;

// fish shell theme: colors what you type, with the same roles as in code. Hex values, so it looks the
// same in every truecolor terminal. Dark only.
const role = {
	text: t.foreground,
	ember: hex("terminal.ansiRed"), // commands and keywords: red, like keywords in code
	gold: hex("terminal.ansiCyan"), // arguments and flags (same gold as cyan in the terminal palette)
	sand: hex("terminal.ansiYellow"), // quoted text, like strings
	teal: hex("terminal.ansiBrightBlue"), // variables and expansions
	blue: hex("terminal.ansiBlue"), // escapes like \n
	green: hex("terminal.ansiGreen"), // current directory, user
	orange: hex("terminal.ansiBrightRed"), // remote host
	grey: hex("terminal.ansiWhite"), // pipes, ;, redirections
	comment: hex("terminal.ansiBrightBlack"), // comments, autosuggestions
	copper: t.cursor, // "you are here": search match, current history item, completion prefix
	selection: t.selection,
	unknownCommand: "#FF3B3B", // the High Vis unexpected-bracket red: a typo stands out from quiet ember
};
const f = (color: string) => color.slice(1);
files["fish/stag-dark.theme"] = `# name: Stag Dark
# url: https://github.com/AntlerCode/stag-theme
# Part of Stag Theme by AntlerCode. Generated from themes/stag-dark.json, do not edit by hand.

# preferred_background: ${f(t.background)}
fish_color_normal ${f(role.text)}
fish_color_command ${f(role.ember)}
fish_color_keyword ${f(role.ember)}
fish_color_param ${f(role.gold)}
fish_color_option ${f(role.gold)}
fish_color_quote ${f(role.sand)}
fish_color_operator ${f(role.teal)}
fish_color_escape ${f(role.blue)}
fish_color_redirection ${f(role.grey)}
fish_color_end ${f(role.grey)}
fish_color_comment ${f(role.comment)} --italics
fish_color_autosuggestion ${f(role.comment)}
fish_color_error ${f(role.unknownCommand)}
fish_color_valid_path --underline
fish_color_cancel -r
fish_color_cwd ${f(role.green)}
fish_color_cwd_root ${f(role.ember)}
fish_color_user ${f(role.green)}
fish_color_host --reset
fish_color_host_remote ${f(role.orange)}
fish_color_status ${f(role.ember)}
fish_color_history_current ${f(role.copper)} --bold
fish_color_search_match --background=${f(role.selection)} --bold
fish_color_selection --background=${f(role.selection)}
fish_pager_color_completion ${f(role.text)}
fish_pager_color_description ${f(role.comment)} --italics
fish_pager_color_prefix ${f(role.copper)} --bold
fish_pager_color_progress ${f(t.background)} --background=${f(role.copper)}
fish_pager_color_selected_background --background=${f(role.selection)}
`;

// GNOME Terminal keeps its colors in dconf profiles, not in a theme file, so Stag ships a small
// script that adds (or updates) a "Stag Dark" profile. A fixed id means running it again updates
// the same profile instead of adding a second one. dconf needs no GNOME Terminal schema, so the
// script also works before GNOME Terminal has been opened once. When the profile list was never
// written, GNOME Terminal shows only its built-in default profile, so that one is kept in the list.
const GNOME_ID = "5b0f6c2e-7a1d-4c3b-9e8f-5374616744ab";
const GNOME_DEFAULT_ID = "b1dcc9dd-5262-4d8d-a863-c897e6d979b9";
const gnomeKeys: [string, string][] = [
	["visible-name", `'${NAME}'`],
	["use-theme-colors", "false"],
	["background-color", `'${t.background}'`],
	["foreground-color", `'${t.foreground}'`],
	["palette", `[${palette.map((p) => `'${p}'`).join(", ")}]`],
	["cursor-colors-set", "true"],
	["cursor-background-color", `'${t.cursor}'`],
	["cursor-foreground-color", `'${t.cursorText}'`],
	["highlight-colors-set", "true"],
	["highlight-background-color", `'${t.selection}'`],
	["highlight-foreground-color", `'${t.selectionText}'`],
];
files["gnome-terminal/stag-dark.sh"] = `#!/bin/sh
${header("#")}# Adds a "Stag Dark" profile to GNOME Terminal, or updates it if it's already there.
# Run it with:  sh stag-dark.sh
set -e
command -v dconf >/dev/null 2>&1 || { echo "dconf not found: this script is for GNOME Terminal on Linux." >&2; exit 1; }

ID=${GNOME_ID}
P=/org/gnome/terminal/legacy/profiles:

list=$(dconf read "$P/list")
case "$list" in
	"") list="['${GNOME_DEFAULT_ID}', '$ID']" ;;
	"@as []" | "[]") list="['$ID']" ;;
	*"$ID"*) ;;
	*) list=$(printf '%s' "$list" | sed "s/]$/, '$ID']/") ;;
esac
dconf write "$P/list" "$list"

${gnomeKeys.map(([k, v]) => `dconf write "$P/:$ID/${k}" "${v}"`).join("\n")}

echo "Stag Dark is now a GNOME Terminal profile."
echo "To use it everywhere: Preferences, click Stag Dark, then its menu (the arrow) and Set as Default."
`;

// Starship prompt: the hand-written layout lives in scripts/starship/stag-dark.toml (its first two
// comment lines are for this repo only); it has a background and a text color slot per segment, filled
// in here. Segments left to right, Tibo's palette first: you (ember), folder (copper), git (green),
// language (sand), then docker and clock on dark UI greys. Text is shadow on the bright segments and
// bone on ember and the greys (the prompt is the one place bone is a text color; every pair is at
// least 4.6:1). No blue or teal.
const BONE = "#FAF7F2";
const starshipTemplate = (await Bun.file("scripts/starship/stag-dark.toml").text())
	.split("\n")
	.slice(2)
	.join("\n");
const starshipSegments: Record<string, [bg: string, text: string]> = {
	user: [role.ember, BONE],
	dir: [role.copper, t.background],
	git: [role.green, t.background],
	lang: [role.sand, t.background],
	extra: [darkGreys[2], BONE],
	time: [darkGreys[1], BONE],
};
const starshipPalette = `[palettes.stag_dark]
${Object.entries(starshipSegments)
	.map(([seg, [bg, text]]) => `color_${seg}_bg = '${bg}'\ncolor_${seg}_fg = '${text}'`)
	.join("\n")}
color_ok = '${role.green}'
color_err = '${role.ember}'
color_vim_replace = '${hex("terminal.ansiMagenta")}'
color_vim_visual = '${role.gold}'
`;
files["starship/stag-dark.toml"] = `${header("#")}# Based on Starship's Gruvbox Rainbow preset (ISC license). Needs a Nerd Font.
${starshipTemplate.replace("{{palette}}", starshipPalette)}`;

for (const [path, text] of Object.entries(files)) {
	await Bun.write(`extras/${path}`, text);
	console.log(`Wrote extras/${path}`);
}
